import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/psr3medjp.css';
import '../../css/m/m4k57zndv.css';
import '../../css/x/xfabrccjz.css';
import '../../css/d/dvizdgbit.css';
import '../../css/b/ba2mbobth.css';
import '../../css/e/eu9eu6b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="psr3medjp"/><path class="m4k57zndv"/><path class="xfabrccjz"/><path class="dvizdgbit"/><path class="ba2mbobth"/><path class="eu9eu6b7h"/></g>`,
		"fallback": "fmicon:card-remove-broken",
	});
}

export default Component;
