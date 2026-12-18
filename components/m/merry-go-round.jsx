import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtubx6bqr.css';
import '../../css/t/ttyk1-d0c.css';
import '../../css/a/ar6c47b9l.css';
import '../../css/v/vmnd_bbvy.css';
import '../../css/d/dtsvbpfwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xtubx6bqr"/><circle class="ttyk1-d0c"/><circle class="ar6c47b9l"/><circle class="vmnd_bbvy"/><rect class="dtsvbpfwf"/></g>`,
		"fallback": "nodo:merry-go-round",
	});
}

export default Component;
