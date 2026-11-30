import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uxef0z3kn.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/m/m58ga0bnz.css';
import '../../css/m/m-l99vb4a.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/a/af0t7ab1e.css';
import '../../css/r/r8v4xzbwr.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7HaChcdL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uxef0z3kn"/><path class="ekrtclbdn"/></mask><mask id="SVGZu81ieKK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="m58ga0bnz"/></mask><g mask="url(#SVG7HaChcdL)"><path class="m-l99vb4a"/></g><path class="yuf9zwh7j"/><path class="af0t7ab1e"/><g mask="url(#SVGZu81ieKK)"><path class="r8v4xzbwr"/></g><g mask="url(#SVGZu81ieKK)"><path class="h5aasnoaq"/></g></g>`,
		"fallback": "kineticons:milk-off-filled",
	});
}

export default Component;
