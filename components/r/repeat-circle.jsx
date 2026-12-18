import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/j/jdmphc0zh.css';
import '../../css/f/fmdo_7bug.css';
import '../../css/a/av0yuljuf.css';
import '../../css/p/pbzrf8b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="jdmphc0zh"/><path class="fmdo_7bug"/><path class="av0yuljuf"/><path class="pbzrf8b5w"/></g>`,
		"fallback": "biskit:repeat-circle",
	});
}

export default Component;
