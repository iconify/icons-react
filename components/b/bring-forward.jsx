import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xge84e-kl.css';
import '../../css/z/z5e364b4c.css';
import '../../css/b/bcvulx09v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xge84e-kl"/><rect class="z5e364b4c"/><line x1="15" x2="15" y1="12" y2="6"/><path class="bcvulx09v"/></g>`,
		"fallback": "nodo:bring-forward",
	});
}

export default Component;
