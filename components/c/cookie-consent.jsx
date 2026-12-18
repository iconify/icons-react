import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ekhoxnyfu.css';
import '../../css/o/oxobxjbxr.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/c/czcw4rb5d.css';
import '../../css/f/fwzdnl9gs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ekhoxnyfu"/><circle class="oxobxjbxr"/><circle class="mvj9hxb9h"/><circle class="czcw4rb5d"/><path class="fwzdnl9gs"/></g>`,
		"fallback": "nodo:cookie-consent",
	});
}

export default Component;
