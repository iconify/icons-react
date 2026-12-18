import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhn353bvm.css';
import '../../css/v/vqvyz939z.css';
import '../../css/d/do0scsbre.css';
import '../../css/h/hd9skvq1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="8" y1="4" y2="4"/><line x1="16" x2="21" y1="4" y2="4"/><path class="zhn353bvm"/><rect class="vqvyz939z"/><line x1="12" x2="12" y1="9.5" y2="12.5"/><rect class="do0scsbre"/><path class="hd9skvq1r"/></g>`,
		"fallback": "nodo:delivery-drone",
	});
}

export default Component;
