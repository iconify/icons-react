import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhxi-trnl.css';
import '../../css/a/amv0po68y.css';
import '../../css/g/gw13csm9y.css';
import '../../css/q/qzbfxbb8k.css';
import '../../css/v/vjalebsto.css';
import '../../css/d/da823fs_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jhxi-trnl"/><line x1="7.5" x2="7.5" y1="3" y2="21"/><line x1="3" x2="21" y1="7.5" y2="7.5"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="16.5" x2="16.5" y1="3" y2="21"/><line x1="3" x2="21" y1="16.5" y2="16.5"/><rect class="amv0po68y"/><rect class="gw13csm9y"/><rect class="qzbfxbb8k"/><rect class="vjalebsto"/><rect class="da823fs_a"/></g>`,
		"fallback": "nodo:chart-heatmap",
	});
}

export default Component;
