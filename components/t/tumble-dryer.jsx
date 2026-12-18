import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/r/rbe8ewj1w.css';
import '../../css/m/mr9hcvq9v.css';
import '../../css/x/xagtfvstf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r74nz77gr"/><line x1="4" x2="20" y1="7.25" y2="7.25"/><circle class="rbe8ewj1w"/><line x1="11" x2="16.5" y1="5" y2="5"/><circle class="mr9hcvq9v"/><path class="xagtfvstf"/></g>`,
		"fallback": "nodo:tumble-dryer",
	});
}

export default Component;
