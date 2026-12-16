import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/olq6oubjb.css';
import '../../css/m/mg2fznbek.css';
import '../../css/y/y9bq_480v.css';
import '../../css/l/lvn0y3bbw.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="olq6oubjb"/><path class="mg2fznbek wm-shine"/><path class="wm-k y9bq_480v"/><path class="lvn0y3bbw wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sun-moon",
	});
}

export default Component;
