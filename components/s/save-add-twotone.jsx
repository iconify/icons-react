import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j6mo9kb6d.css';
import '../../css/w/wix--abns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdfn3ibgu"/><path class="zx33ln8of"/><g class="n52mgrb1s"><path class="j6mo9kb6d"/><path class="wix--abns"/></g></g>`,
		"fallback": "fmicon:save-add-twotone",
	});
}

export default Component;
