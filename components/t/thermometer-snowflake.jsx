import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u2ka26yje.css';
import '../../css/g/g-clycblk.css';
import '../../css/j/jx5u4nbnj.css';
import '../../css/p/ps6gdacnv.css';
import '../../css/l/lj65nj6bl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="u2ka26yje wm-shadow"/><path class="g-clycblk wm-shadow"/><path class="jx5u4nbnj"/><path class="ps6gdacnv"/><path class="lj65nj6bl"/></g>`,
		"fallback": "withicons-brutal:thermometer-snowflake",
	});
}

export default Component;
