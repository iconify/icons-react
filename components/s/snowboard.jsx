import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cj9jq7bdj.css';
import '../../css/a/a9vfzddmv.css';
import '../../css/g/g0v-krcec.css';
import '../../css/v/vqp-9qbii.css';
import '../../css/e/e3awkg28t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cj9jq7bdj wm-shadow"/><path class="a9vfzddmv wm-shadow"/><path class="g0v-krcec"/><path class="vqp-9qbii"/><path class="e3awkg28t"/></g>`,
		"fallback": "withicons-brutal:snowboard",
	});
}

export default Component;
