import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaqn05azn.css';
import '../../css/t/t-c-uxhyo.css';
import '../../css/l/lf940mbnz.css';
import '../../css/g/grrca-k8c.css';
import '../../css/s/so8hnqbqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kaqn05azn"/><circle class="t-c-uxhyo"/><circle class="lf940mbnz"/><circle class="grrca-k8c"/><path class="so8hnqbqg"/></g>`,
		"fallback": "nodo:pea-pod",
	});
}

export default Component;
