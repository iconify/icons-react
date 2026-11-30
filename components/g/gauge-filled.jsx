import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yx7p96b0w.css';
import '../../css/l/liop8wb6y.css';
import '../../css/x/xlq4e9ggw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGdUtwbKe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yx7p96b0w"/></mask><g mask="url(#SVGGdUtwbKe)"><path class="liop8wb6y"/></g><path class="xlq4e9ggw"/></g>`,
		"fallback": "kineticons:gauge-filled",
	});
}

export default Component;
