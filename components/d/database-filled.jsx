import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i1dhldrgt.css';
import '../../css/g/g60x7ujch.css';
import '../../css/j/jwoye9ybp.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/t/t5p775f_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqwMZac7e" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i1dhldrgt"/></mask><g mask="url(#SVGqwMZac7e)"><path class="g60x7ujch"/><path class="jwoye9ybp"/><path class="apiw5qbyf"/></g><path class="t5p775f_c"/></g>`,
		"fallback": "kineticons:database-filled",
	});
}

export default Component;
