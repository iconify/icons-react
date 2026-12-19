import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui-wq0bgj.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/a/a8835xb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ui-wq0bgj"/><path class="vdfn3ibgu"/><path class="a8835xb0o"/></g>`,
		"fallback": "fmicon:save-2",
	});
}

export default Component;
