import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebvx5pt_j.css';
import '../../css/i/iopdqzzpy.css';
import '../../css/k/k0apdna_f.css';
import '../../css/u/uljpwp8sq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ebvx5pt_j"/><path class="iopdqzzpy"/><path class="k0apdna_f"/><line x1="18.82" x2="19.08" y1="3.79" y2="2.83"/><line x1="19.71" x2="20.67" y1="4.68" y2="4.42"/><line x1="19.38" x2="20.09" y1="5.88" y2="6.59"/><path class="uljpwp8sq"/></g>`,
		"fallback": "nodo:bomb",
	});
}

export default Component;
