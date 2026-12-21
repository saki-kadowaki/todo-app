export function getStatusLabel(status) {
    switch (status) {
        case 'TODO':
            return '未着手'
        case 'IN_PROGRESS':
            return '進行中'
        case 'DONE':
            return '完了'
        default:
            return status
    }
}

export function getStatusClass(status) {
    switch (status) {
        case 'TODO':
            return 'status-todo'
        case 'IN_PROGRESS':
            return 'status-progress'
        case 'DONE':
            return 'status-done'
        default:
            return ''
    }
}