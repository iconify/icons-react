import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/y1wz7_uef.css';
import '../../css/l/lm536r0fq.css';
import '../../css/q/q5pv0utxo.css';
import '../../css/c/ctpkambqe.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7TsPrdIK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y1wz7_uef"/><path class="lm536r0fq"/><path class="q5pv0utxo"/><path class="ctpkambqe"/></mask><g mask="url(#SVG7TsPrdIK)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:padding-filled",
	});
}

export default Component;
