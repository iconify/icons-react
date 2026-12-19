import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/h/ho04uibuj.css';
import '../../css/p/phjdh4f4n.css';
import '../../css/n/n1hlb2tpj.css';
import '../../css/o/odfb63bau.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ho04uibuj"/></g><path class="phjdh4f4n"/><path class="n1hlb2tpj"/><path class="odfb63bau"/><path class="b84i6sbup"/></g>`,
		"fallback": "fmicon:lock-circle-duotone",
	});
}

export default Component;
