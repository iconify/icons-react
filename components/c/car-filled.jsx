import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pci86x7zf.css';
import '../../css/f/fmk2lxb1f.css';
import '../../css/t/ty-eesixe.css';
import '../../css/t/toko__p3o.css';
import '../../css/a/aa258ussr.css';
import '../../css/i/i043-pphh.css';
import '../../css/k/kdybz_aht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pci86x7zf"/><path class="fmk2lxb1f"/><path class="ty-eesixe"/><path class="toko__p3o"/><path class="aa258ussr"/><path class="i043-pphh"/><path class="kdybz_aht"/></g>`,
		"fallback": "kineticons:car-filled",
	});
}

export default Component;
