import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gxvrxmjhs.css';
import '../../css/v/v7bqa65xx.css';
import '../../css/s/se87bac5g.css';
import '../../css/f/f5v1ucctw.css';
import '../../css/g/gahz6ybea.css';
import '../../css/g/gn-nnmhht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gxvrxmjhs"/><circle class="v7bqa65xx"/><circle class="se87bac5g"/><circle class="f5v1ucctw"/><circle class="gahz6ybea"/><path class="gn-nnmhht"/></g>`,
		"fallback": "nodo:owl",
	});
}

export default Component;
