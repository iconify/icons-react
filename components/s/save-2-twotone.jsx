import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui-wq0bgj.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ui-wq0bgj"/><path class="vdfn3ibgu"/><path class="zx33ln8of"/></g>`,
		"fallback": "fmicon:save-2-twotone",
	});
}

export default Component;
