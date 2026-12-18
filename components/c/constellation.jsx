import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqxjlvezy.css';
import '../../css/s/sdh1wwinv.css';
import '../../css/z/z8gq2ip2i.css';
import '../../css/t/tjckvsbgi.css';
import '../../css/y/yowrdnb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jqxjlvezy"/><circle class="sdh1wwinv"/><circle class="z8gq2ip2i"/><path class="tjckvsbgi"/><circle class="yowrdnb8i"/><line x1="5.61" x2="7.39" y1="15.67" y2="11.33"/><line x1="10.11" x2="11.89" y1="10.52" y2="11.73"/><line x1="15.13" x2="16.17" y1="11.22" y2="9.87"/><line x1="15.19" x2="17.31" y1="14.73" y2="17.27"/></g>`,
		"fallback": "nodo:constellation",
	});
}

export default Component;
