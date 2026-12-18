import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvmxomb3v.css';
import '../../css/l/l4immvaxt.css';
import '../../css/s/sprxf_bqn.css';
import '../../css/j/jft-yybii.css';
import '../../css/s/s4c-7wbdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gvmxomb3v"/><circle class="l4immvaxt"/><circle class="sprxf_bqn"/><circle class="jft-yybii"/><circle class="s4c-7wbdc"/></g>`,
		"fallback": "nodo:horseshoe",
	});
}

export default Component;
