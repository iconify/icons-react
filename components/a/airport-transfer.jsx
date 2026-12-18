import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6kdgub6o.css';
import '../../css/d/dj2r-rbam.css';
import '../../css/s/sa7dqqb0v.css';
import '../../css/d/d2mfbvbtf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6kdgub6o"/><line x1="8.5" x2="13.5" y1="18.5" y2="18.5"/><circle class="dj2r-rbam"/><circle class="sa7dqqb0v"/><path class="d2mfbvbtf"/></g>`,
		"fallback": "nodo:airport-transfer",
	});
}

export default Component;
