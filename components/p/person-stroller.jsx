import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umppynojg.css';
import '../../css/n/n-y40_bbn.css';
import '../../css/y/ytvbxoang.css';
import '../../css/a/am8e8h88o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="umppynojg"/><path class="n-y40_bbn"/><circle class="ytvbxoang"/><circle class="am8e8h88o"/></g>`,
		"fallback": "nodo:person-stroller",
	});
}

export default Component;
