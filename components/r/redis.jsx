import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.fe4db7bod {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.027 29.579c-1.971 1.025-12.197 5.228-14.37 6.362c-2.173 1.133-3.386 1.126-5.105.303S8.958 31.03 6.994 30.09c-1.957-.938-2-1.581-.08-2.332M41 27.261c1.927.708 2.007 1.292.028 2.318");
}

.h_11zo7ak {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.05 15.459c-1.972 1.025-12.198 5.228-14.37 6.362c-2.174 1.133-3.387 1.126-5.106.303S8.98 16.91 7.016 15.97c-1.957-.938-2-1.581-.08-2.332c1.929-.751 12.746-4.997 15.028-5.82c2.289-.823 3.076-.852 5.025-.137c1.943.714 12.103 4.758 14.031 5.459c1.928.707 2.008 1.292.03 2.318");
}

.iruv4bc_s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.05 19.457c-1.972 1.025-12.198 5.228-14.37 6.362c-2.174 1.133-3.387 1.126-5.106.303S8.98 20.908 7.016 19.969M5.522 14.72v3.965M42.5 14.196v3.989m-1.45 1.272s1.45-.5 1.45-1.272M7.016 19.97s-1.494-.785-1.494-1.285");
}

.kmpyn9kpy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.995 34.089S5.5 33.304 5.5 32.804m1.415-5.045l.977-.262M41 27.26l-.892-.238m-21.633-8.837l5.547 2.507l3-4l-8.5 1.5");
}

.lexm5vatl {
  cx: 15.522px;
  cy: 14.692px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.5px;
  ry: 1.5px;
}

.phhxofkqf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.022 14.692l5.5-2l5 2l-5.5 2.5zm5.5-2v4.272m-8-2.772l.75-1.75l3.5-.25l-2.25-1v-2l-2 1l-3-1l1 2l-2.5 1l3.5.5z");
}

.uvbd2n70z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.05 26.453c-1.972 1.025-12.198 5.228-14.37 6.362c-2.174 1.133-3.387 1.126-5.106.303S8.98 27.904 7.016 26.965m-1.494-5.248v3.964M42.5 21.192v3.989m-1.45 1.272s1.45-.5 1.45-1.272M7.016 26.966s-1.494-.785-1.494-1.285m1.415-5.045l.977-.262m33.106-.237l-.89-.24");
}

.w9bk37bjs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.05 22.455c-1.972 1.025-12.198 5.228-14.37 6.362c-2.174 1.133-3.387 1.126-5.106.303S8.98 23.906 7.016 22.967c-1.957-.938-2-1.581-.08-2.332m34.085-.498c1.927.708 2.007 1.292.028 2.318");
}

.xzepa9ovq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.027 33.577c-1.971 1.025-12.197 5.228-14.37 6.362c-2.173 1.133-3.386 1.126-5.105.303S8.958 35.028 6.994 34.089M5.5 28.84v3.965m36.978-4.489v3.989m-1.451 1.272s1.451-.5 1.451-1.272");
}
</style><path class="h_11zo7ak"/><path class="iruv4bc_s"/><path class="w9bk37bjs"/><path class="uvbd2n70z"/><path class="fe4db7bod"/><path class="xzepa9ovq"/><path class="kmpyn9kpy"/><ellipse class="lexm5vatl"/><path class="phhxofkqf"/>`,
		"fallback": "arcticons:redis",
	});
}

export default Component;
