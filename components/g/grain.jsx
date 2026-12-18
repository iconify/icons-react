import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/t/twsvgdh_s.css';
import '../../css/m/mkgrdibfw.css';
import '../../css/b/bin3bjb8z.css';
import '../../css/i/ipckyyhdv.css';
import '../../css/f/f9kohpbdb.css';
import '../../css/k/kj5duddnl.css';
import '../../css/x/xml1d8bys.css';
import '../../css/i/ia8jiuxfq.css';
import '../../css/f/f1u_vcb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="twsvgdh_s"/><circle class="mkgrdibfw"/><circle class="bin3bjb8z"/><circle class="ipckyyhdv"/><circle class="f9kohpbdb"/><circle class="kj5duddnl"/><circle class="xml1d8bys"/><circle class="ia8jiuxfq"/><circle class="f1u_vcb5j"/></g>`,
		"fallback": "nodo:grain",
	});
}

export default Component;
