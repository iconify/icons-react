import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0ddk9pgo.css';
import '../../css/e/e3h-fg8hu.css';
import '../../css/c/cezhx5-lt.css';
import '../../css/e/ecj4ntbnq.css';
import '../../css/a/alryq-bje.css';
import '../../css/o/o5n61tbtj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y0ddk9pgo"/><path class="e3h-fg8hu"/><path class="cezhx5-lt"/><path class="ecj4ntbnq"/><path class="alryq-bje"/><path class="o5n61tbtj"/></g>`,
		"fallback": "kineticons:folder-tree-filled",
	});
}

export default Component;
