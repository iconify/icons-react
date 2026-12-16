import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/au_-fxele.css';
import '../../css/b/bu488irqx.css';
import '../../css/h/h5tykrf2s.css';
import '../../css/d/dxveczbaj.css';
import '../../css/x/xlm7qtv_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="au_-fxele wm-shadow"/><path class="bu488irqx wm-shadow"/><path class="h5tykrf2s"/><path class="dxveczbaj"/><path class="xlm7qtv_w"/></g>`,
		"fallback": "withicons-brutal:castle",
	});
}

export default Component;
