import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wa892_b1k.css';
import '../../css/i/iset-57ru.css';
import '../../css/s/s1kg-bt0k.css';
import '../../css/a/aal3krata.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wa892_b1k wm-shadow"/><path class="iset-57ru wm-shadow"/><path class="s1kg-bt0k"/><path class="aal3krata"/><path class="vvx5zcbvx wm-s"/></g>`,
		"fallback": "withicons-brutal:droplet-off",
	});
}

export default Component;
