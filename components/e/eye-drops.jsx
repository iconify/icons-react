import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwz7ur_xz.css';
import '../../css/k/kexaihbvp.css';
import '../../css/h/hm1xp2bzy.css';
import '../../css/g/gexeqdtki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xwz7ur_xz"/><circle class="kexaihbvp"/><path class="hm1xp2bzy"/><circle class="gexeqdtki"/></g>`,
		"fallback": "nodo:eye-drops",
	});
}

export default Component;
