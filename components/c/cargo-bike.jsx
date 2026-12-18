import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h69sp7b_r.css';
import '../../css/p/py5b35bee.css';
import '../../css/j/jf4bwpcft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="h69sp7b_r"/><circle class="py5b35bee"/><rect class="jf4bwpcft"/><line x1="5.5" x2="9.25" y1="17.25" y2="17.25"/><line x1="14.5" x2="16.75" y1="17.25" y2="17.5"/><line x1="5.5" x2="7" y1="17.25" y2="10"/><line x1="5" x2="7.75" y1="10" y2="10"/><line x1="19" x2="16.75" y1="17.75" y2="8.5"/><line x1="15.25" x2="18" y1="8.5" y2="8.5"/></g>`,
		"fallback": "nodo:cargo-bike",
	});
}

export default Component;
