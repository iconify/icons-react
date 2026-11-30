import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hwf573-1v.css';
import '../../css/z/zix66fb7i.css';
import '../../css/w/w1lpoccej.css';
import '../../css/q/qrx12abwd.css';
import '../../css/e/e-3fufbxq.css';
import '../../css/c/cukfqmirb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGfOjqSMLi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hwf573-1v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zix66fb7i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w1lpoccej"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qrx12abwd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e-3fufbxq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cukfqmirb"/></g></mask><rect mask="url(#SVGfOjqSMLi)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-pull-request-create-arrow-filled",
	});
}

export default Component;
