import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/b/bhqm0kbaw.css';
import '../../css/h/hpr3nebka.css';
import '../../css/y/ye320i6gg.css';
import '../../css/u/uw6biobcr.css';
import '../../css/a/a814utcfj.css';
import '../../css/s/srmo5rbbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="bhqm0kbaw"/><path class="hpr3nebka"/><path class="ye320i6gg"/><path class="uw6biobcr"/><path class="a814utcfj"/><path class="srmo5rbbb"/></g>`,
		"fallback": "fmicon:convert-3d-cube-twotone",
	});
}

export default Component;
