import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/o/o-fa12b5j.css';
import '../../css/f/f7uj5bflj.css';
import '../../css/g/g1pw2e9rl.css';
import '../../css/n/n6h2cm5ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="o-fa12b5j"/><path class="f7uj5bflj"/><path class="g1pw2e9rl"/><path class="n6h2cm5ud"/></g>`,
		"fallback": "fmicon:box-search-broken",
	});
}

export default Component;
