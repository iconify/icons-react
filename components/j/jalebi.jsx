import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/b/bfiom5hck.css';
import '../../css/t/t_8jzcbzg.css';
import '../../css/m/mx5q-b1-z.css';
import '../../css/d/d3l8gib0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGHDmqXcrS" x1="0" x2="0" y1="-40" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGqMX0hcgu" x1="3" x2="21" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path stroke="url(#SVGHDmqXcrS)" class="bfiom5hck wm-shadow"/><path class="t_8jzcbzg wm-k"/><path stroke="url(#SVGqMX0hcgu)" class="mx5q-b1-z wm-k"/><path class="d3l8gib0h wm-shine"/></g>`,
		"fallback": "withicons-suite:jalebi",
	});
}

export default Component;
