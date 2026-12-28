import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g74m3rybx.css';
import '../../css/z/z4vf1fb_t.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g74m3rybx"/><path class="z4vf1fb_t"/>`,
		"fallback": "flag:ma-4x3",
	});
}

export default Component;
