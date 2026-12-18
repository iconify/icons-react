import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/j/jsnbpv58k.css';
import '../../css/c/caobht34s.css';
import '../../css/g/gnscoolvn.css';
import '../../css/z/zrjs_bclu.css';
import '../../css/p/p8afhblik.css';
import '../../css/m/myspmbbca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="jsnbpv58k"/><path class="caobht34s"/><path class="gnscoolvn"/><path class="zrjs_bclu"/><path class="p8afhblik"/><path class="myspmbbca"/></g>`,
		"fallback": "biskit:football",
	});
}

export default Component;
