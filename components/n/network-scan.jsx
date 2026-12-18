import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xcgp05vap.css';
import '../../css/e/eayfb4bri.css';
import '../../css/g/gqs-sg3qd.css';
import '../../css/g/gxdr6gb_o.css';
import '../../css/w/wiy6bcmgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xcgp05vap"/><circle class="eayfb4bri"/><circle class="gqs-sg3qd"/><line x1="7.5" x2="12.25" y1="5.25" y2="5.25"/><line x1="5.25" x2="5.25" y1="7.5" y2="12.25"/><circle class="gxdr6gb_o"/><line x1="18.6" x2="21" y1="18.6" y2="21"/><circle class="wiy6bcmgs"/></g>`,
		"fallback": "nodo:network-scan",
	});
}

export default Component;
