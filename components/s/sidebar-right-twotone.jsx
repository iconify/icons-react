import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/r/r2byxr6kv.css';
import '../../css/l/lweq95bbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="r2byxr6kv"/><path class="lweq95bbt"/></g>`,
		"fallback": "fmicon:sidebar-right-twotone",
	});
}

export default Component;
