import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/y/yo0_r9bvk.css';
import '../../css/c/cznvjeb0l.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/a/a6gllsb5h.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gl3o38_gx.css';
import '../../css/j/j2xhv4b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVG4m2cJcQA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yo0_r9bvk"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="cznvjeb0l"/></g><path class="ffs26fbkv"/><path class="a6gllsb5h"/><g mask="url(#SVG4m2cJcQA)"><path class="sxs-rfblv"/></g><path class="gl3o38_gx"/><path class="j2xhv4b7i"/></g>`,
		"fallback": "kineticons:monitor-off-filled",
	});
}

export default Component;
