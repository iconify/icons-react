import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/e/ebb6o3aez.css';
import '../../css/s/sv4y53rze.css';
import '../../css/i/i7nj5vc9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="ebb6o3aez"/><path class="sv4y53rze"/><path class="i7nj5vc9j"/></g>`,
		"fallback": "fmicon:more-bulk",
	});
}

export default Component;
