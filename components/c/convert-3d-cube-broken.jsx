import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';
import '../../css/b/bhqm0kbaw.css';
import '../../css/h/hpr3nebka.css';
import '../../css/y/ye320i6gg.css';
import '../../css/u/uw6biobcr.css';
import '../../css/a/a814utcfj.css';
import '../../css/p/ps9z7mvjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/><path class="bhqm0kbaw"/><path class="hpr3nebka"/><path class="ye320i6gg"/><path class="uw6biobcr"/><path class="a814utcfj"/><path class="ps9z7mvjx"/></g>`,
		"fallback": "fmicon:convert-3d-cube-broken",
	});
}

export default Component;
