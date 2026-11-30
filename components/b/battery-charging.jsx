import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gblecp6jb.css';
import '../../css/z/zo0n-0bxn.css';
import '../../css/g/g7sft971f.css';
import '../../css/d/d2b9l-bei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGHkuKgdiM" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gblecp6jb"/></mask></defs><g mask="url(#SVGHkuKgdiM)"><path class="zo0n-0bxn"/></g><g mask="url(#SVGHkuKgdiM)"><path class="g7sft971f"/></g><path class="d2b9l-bei"/></g>`,
		"fallback": "kubai-line:battery-charging",
	});
}

export default Component;
