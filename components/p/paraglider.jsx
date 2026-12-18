import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7tzxz43c.css';
import '../../css/q/qw0rhm64r.css';
import '../../css/m/mr0y_5b_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z7tzxz43c"/><circle class="qw0rhm64r"/><path class="mr0y_5b_v"/></g>`,
		"fallback": "nodo:paraglider",
	});
}

export default Component;
