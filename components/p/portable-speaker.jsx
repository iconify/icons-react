import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/krcycpb4y.css';
import '../../css/o/owc8tuejm.css';
import '../../css/v/v81fvrbab.css';
import '../../css/x/xwp5w94ry.css';
import '../../css/i/imakclbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="krcycpb4y"/><path class="owc8tuejm"/><circle class="v81fvrbab"/><circle class="xwp5w94ry"/><circle class="imakclbbz"/></g>`,
		"fallback": "nodo:portable-speaker",
	});
}

export default Component;
