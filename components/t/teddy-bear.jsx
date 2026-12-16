import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vml7igb9i.css';
import '../../css/k/k1uos9wpm.css';
import '../../css/e/eklu0tblj.css';
import '../../css/m/m18zo3mph.css';
import '../../css/y/yq9r2yz4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vml7igb9i wm-shadow"/><path class="k1uos9wpm wm-shadow"/><path class="eklu0tblj"/><path class="m18zo3mph"/><path class="yq9r2yz4v"/></g>`,
		"fallback": "withicons-brutal:teddy-bear",
	});
}

export default Component;
