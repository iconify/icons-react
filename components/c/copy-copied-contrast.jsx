import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m4kib5dlv.css';
import '../../css/z/zccmtdbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m4kib5dlv"/><path class="zccmtdbhd"/>`,
		"fallback": "pikaicons:copy-copied-contrast",
	});
}

export default Component;
