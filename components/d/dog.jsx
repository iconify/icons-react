import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnfiujkpj.css';
import '../../css/l/lldm9p3-m.css';
import '../../css/s/sg8kxys6c.css';
import '../../css/m/mmm3imb2l.css';
import '../../css/j/jfdnaug-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tnfiujkpj"/><path class="lldm9p3-m"/><circle class="sg8kxys6c"/><circle class="mmm3imb2l"/><path class="jfdnaug-c"/></g>`,
		"fallback": "nodo:dog",
	});
}

export default Component;
