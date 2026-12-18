import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nzoijikoz.css';
import '../../css/i/ivjvdibka.css';
import '../../css/t/t-wsi0oga.css';
import '../../css/l/lds1rk_0k.css';
import '../../css/k/kgqctubpd.css';
import '../../css/s/s7s7g0bpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nzoijikoz"/><path class="ivjvdibka"/><path class="t-wsi0oga"/><path class="lds1rk_0k"/><path class="kgqctubpd"/><path class="s7s7g0bpo"/></g>`,
		"fallback": "biskit:money-receive",
	});
}

export default Component;
