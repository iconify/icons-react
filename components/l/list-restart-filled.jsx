import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/g/gql82hbgi.css';
import '../../css/o/oiwshuc6i.css';
import '../../css/k/ks0g4uxvb.css';
import '../../css/f/fntzryfta.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXlopXdpY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_l-p1bke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gql82hbgi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oiwshuc6i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ks0g4uxvb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fntzryfta"/></g></mask><rect mask="url(#SVGXlopXdpY)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-restart-filled",
	});
}

export default Component;
