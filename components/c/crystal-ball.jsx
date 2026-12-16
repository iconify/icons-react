import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tnjghlfdl.css';
import '../../css/t/tb2ulzyzs.css';
import '../../css/j/jzyn32byq.css';
import '../../css/p/pzm96f49x.css';
import '../../css/y/ynjzx3mfj.css';
import '../../css/g/g8n191bla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tnjghlfdl"/><path class="tb2ulzyzs wm-shine"/><path class="jzyn32byq wm-k"/><path class="pzm96f49x wm-a"/><path class="wm-s ynjzx3mfj"/><path class="g8n191bla wm-deco"/></g>`,
		"fallback": "withicons-kawaii:crystal-ball",
	});
}

export default Component;
