import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iznzvcbem.css';
import '../../css/o/o6t0kpbfn.css';
import '../../css/a/ar6ifvlte.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/l/lnpjmqpbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iznzvcbem"/><path class="o6t0kpbfn"/><path class="ar6ifvlte"/><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="lnpjmqpbo"/></g>`,
		"fallback": "fmicon:box-add-broken",
	});
}

export default Component;
