import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.d83dkck1z {
  fill: var(--svg-color--cf251f, #cf251f);
  d: path("m19.05 11.79l7.61 4.66c.16.1 2.17-3.38 2.62-5.34zm-8.03 7.44l4.3 8.3a27 27 0 0 0 6.4-4.85zm-7.13 1.63l-.59 7.29c1.13 1.58 2.72 1.71 4.38 1.59c-1.2-3-3.61-9-3.8-8.88ZM21.2 4.53l8.59 1.2c-.46-1.94-1.87-3.19-4.26-3.58z");
}

.evix-bc2k {
  fill: var(--svg-color--e62923, #e62923);
  d: path("m21.81 22.7l-3-11.74L10.25 19zm7.51-11.57l-8.1-6.62l-2.26 7.3zm-3.79-8.98l-4.77 2.63l-3-2.67zM2 24.38l2-3.64l-1.62-4.34z");
}

.h8fnprbnu {
  stop-color: var(--svg-color--871101, #871101);
}

.i6ty7-zto {
  d: path("m19.04 11.77l2.75 10.91c3.24-3.4 6.15-7.07 7.57-11.6z");
}

.k8d5zacgq {
  d: path("m28.44 28.54l-1.78-12.28l-4.85 6.4z");
}

.oe74w3r0p {
  stop-color: var(--svg-color--7e110b, #7e110b);
}

.ox-btdxlv {
  fill: var(--svg-color--e2242a, #e2242a);
  d: path("M7.98 7.98c4.16-4.12 9.52-6.56 11.58-4.48s-.12 7.12-4.28 11.24s-9.46 6.7-11.51 4.62c-2.06-2.08.05-7.26 4.21-11.38");
}

.q7xz9abfp {
  stop-color: var(--svg-color--911209, #911209);
}

.rqixxnb6i {
  fill: var(--svg-color--b8211c, #b8211c);
  d: path("m7.8 29.93l3.22-10.7l10.7 3.45c-3.85 3.63-8.16 6.71-13.93 7.25");
}

.u1wehbbve {
  fill: var(--svg-color--e62923, #e62923);
  d: path("m7.8 29.94l3.25-10.67l-7.17 1.54z");
}

.veuf6qxqw {
  stop-color: var(--svg-color--9e0c00, #9e0c00);
}

.w0ctt7b3t {
  fill: var(--svg-color--fcb19d, #fcb19d);
  d: path("m2.27 16.26l1.63 4.6l7.06-1.57l8.06-7.5l2.27-7.22l-3.57-2.53l-6.09 2.28C9.71 6.1 5.98 9.64 5.85 9.7c-.13.07-2.46 4.47-3.58 6.56");
}

.wjhmgyw-f {
  fill: var(--svg-color--e2242a, #e2242a);
  d: path("m23.7 20.47l-16 9.49l20.71-1.4L30 7.7z");
}

.y-yn4pber {
  fill: var(--svg-color--b8211c, #b8211c);
  d: path("M29.34 11.14c1.1-3.33 1.35-8.1-3.84-8.99l-4.27 2.36zM2 24.34c.15 5.48 4.11 5.57 5.8 5.61l-3.9-9.1z");
}

.yd_yl2bqd {
  d: path("m28.46 28.54l-13.03-1.02l-7.65 2.41z");
}
</style><defs><linearGradient id="SVGofdRKcra" x1="30" x2="22" y1="24" y2="19" gradientUnits="userSpaceOnUse"><stop class="h8fnprbnu"/><stop offset=".99" class="q7xz9abfp"/></linearGradient><linearGradient id="SVGTwB03dXp" x1="23" x2="16" y1="33" y2="28" href="#SVGofdRKcra"/><linearGradient id="SVGYY86zeKc" x1="27" x2="21" y1="18" y2="13" href="#SVGofdRKcra"><stop class="oe74w3r0p"/><stop offset=".99" class="veuf6qxqw"/></linearGradient></defs><path class="wjhmgyw-f"/><path fill="url(#SVGofdRKcra)" class="k8d5zacgq"/><path fill="url(#SVGTwB03dXp)" class="yd_yl2bqd"/><path class="u1wehbbve"/><path class="evix-bc2k"/><path class="w0ctt7b3t"/><path class="ox-btdxlv"/><path class="rqixxnb6i"/><path fill="url(#SVGYY86zeKc)" class="i6ty7-zto"/><path class="y-yn4pber"/><path class="d83dkck1z"/>`,
		"fallback": "vscode-icons:file-type-ruby",
	});
}

export default Component;
