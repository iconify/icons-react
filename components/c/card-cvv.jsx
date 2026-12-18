import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/g/g-azbrcmq.css';
import '../../css/f/fw7cgjhhx.css';
import '../../css/x/x87qmuzuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><line x1="2.5" x2="21.5" y1="8.25" y2="8.25"/><line x1="2.5" x2="21.5" y1="11.75" y2="11.75"/><line x1="5.5" x2="8" y1="15.5" y2="15.5"/><circle class="g-azbrcmq"/><circle class="fw7cgjhhx"/><circle class="x87qmuzuh"/></g>`,
		"fallback": "nodo:card-cvv",
	});
}

export default Component;
