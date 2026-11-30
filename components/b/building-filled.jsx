import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rcf_ctb9p.css';
import '../../css/l/ltacvgnfc.css';
import '../../css/h/hnzshmbtp.css';
import '../../css/x/xxp0iabex.css';
import '../../css/s/spyz-bhkq.css';
import '../../css/f/fjfkz6bwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGZMnHcNj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rcf_ctb9p"/><path class="ltacvgnfc"/><path class="hnzshmbtp"/></mask><g mask="url(#SVGGZMnHcNj)"><path class="xxp0iabex"/></g><path class="spyz-bhkq"/><path class="fjfkz6bwl"/></g>`,
		"fallback": "kineticons:building-filled",
	});
}

export default Component;
