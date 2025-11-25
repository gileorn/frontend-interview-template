import React, { useEffect, useState } from 'react'

// here you can add styles
import './ListItem.css'
// here is the ts type of the data
import { Item } from '../types'
// here are the icons if you need them
import { ChevronRight, ChevronDown } from 'react-feather'
// here is the method to get the data
// const result = await getDocumentChildItems()
import { getDocumentChildItems } from '../actions/getItems'
import { flushSync } from 'react-dom'

interface Props {
  item: Item
  expanded: boolean
  hovered: boolean
  children: React.ReactNode
  onClick: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

/**
 *
 * - expanded /not expanded state
 * - loading state for async loading of inner items
 * - redering inner items
 */
export const ListItem = ({
  item,
  expanded,
  hovered,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: Props) => {
  return (
    <div className="container">
      <div
        className={`item ${hovered ? 'item-hovered' : ''}`}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <ListItemIcon expanded={expanded} hovered={hovered} icon={item.emoji} />
        <span>{item.title}</span>
      </div>
      {expanded && <div className="children">{children}</div>}
    </div>
  )
}

function ListItemIcon({
  hovered,
  expanded,
  icon,
}: {
  icon: string
  expanded: boolean
  hovered: boolean
}) {
  if (hovered) {
    return <div className="icon">{expanded ? <ChevronRight /> : <ChevronDown />}</div>
  }

  return <div className="icon">{icon}</div>
}

export function ListItemContainer({ item }: { item: Item }) {
  const [expanded, setExpanded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [loading, setLoading] = useState(false)
  const [childItems, setChildItems] = useState<Item[]>([])

  const handleClick = async () => {
    setExpanded((prev) => !prev)
    setLoading(true)
    const items = await getDocumentChildItems(item.id)
    setChildItems(items || [])
    setLoading(false)
  }

  useEffect(() => {})

  return (
    <ListItem
      item={item}
      hovered={hovered}
      expanded={expanded}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {loading && <span>Loading pages ...</span>}
      {!loading &&
        childItems.map((child) => <ListItemContainer item={child} key={`${child.id}`} />)}
    </ListItem>
  )
}
