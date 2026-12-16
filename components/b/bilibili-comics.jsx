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
		"content": `<style>.a9ho_pmgq {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.421 31.888c.47-1.446 3.018-2.453 4.042-1.656c.889.69-.203 1.894-.87 2.526c-.017.938 1.719 1.98 2.61 2.161m-23.41-14.793c-.338 1.502-.652 2.652-1.993 4.127m9.113-13.316c-.036 1.33.007 2.402-.179 4.029m-5.676-1.727l5.637-1.965m-4.844 3.414l4.824-1.826m-4.188 3.176l4.168-1.529m-4.347 5.677l-1.012-2.044c2.175-.542 4.872-1.45 7.066-2.462m-6.074 4.308l5.836-1.767m-4.704-.476l.674 1.508m1.826-2.501l.02 2.064m2.78-3.235c-.348.87-.433 1.964-.457 2.858m-6.561 3.175c.366.11 1.262-.163 1.768-.309l4.564-1.31c1.712.239-2.9 4.681-7.612 5.65");
}

.eib332blp {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.126 14.204c1.075.216 2.05.7 2.639 1.235m-2.077 1.431c1.058.225 1.913.886 1.796 1.572m.944-5.609c.749.679 1.651 2.18 2.032 3.616m21.88 19.08c-.538 3.085-4.04 4.9-7.463 6.749m-1.425-10.28c-1.42 1.529-3.353 4.742-3.498 5.913l-4.133 4.278");
}

.ff9i8fyqr {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.61 22.484c2.502 1.108 5.146 2.854 9.488 2.498M24.45 12.52c3.31-1.286 7.616-2.225 11.536-3.032l-.505-.225M24.97 17.07l2.5 6.43m-.186-.82l8.674-1.403m1.095-8.224c-.181.266-.277.664-.365 1.46l-.87 7.859m-1.572-9.628a6.2 6.2 0 0 0-.562 2.161l-.252 4.772m.505-6.652l-7.439 1.501c.869 1.904 1.494 3.345 2.134 5.853m-.982-3.284l5.782-1.263");
}

.ji71rtbgq {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12.017 33.086l8.024-2.69c1.05-.353 2.18.21 2.532 1.26l1.656 4.937a1.996 1.996 0 0 1-1.26 2.532l-8.025 2.69a1.996 1.996 0 0 1-2.532-1.26l-1.655-4.937a1.996 1.996 0 0 1 1.26-2.532m1.296 3.808l1.674-1.377M22 34.002l-2.372.105m-3.199.529l.207.37");
}

.qra0bdcxn {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.47 34.307c.683-.653.913-.962 1.04-1.458m-2.504 3.959c.48 1.195 1.837.582 1.668-.643c.524.858 1.815.607 1.631-.568m-7.965-6.629l1.881 1.825m4.547-3.873l.057 2.526m13.735.506c2.919-2.195 3.301-3.167 3.632-5.776c.217-1.714 1.196-2.59 2.68-1.568c1.47 1.012.299 4.44-.696 6.014c1.09-.345 2.556.597 2.53 1.68c1.652 1.492 1.759 3.504-.183 4.814c-1.277 1.939-5.865 2.966-8.253-.014c-1.542-1.925-.593-4.487.29-5.15");
}

.tegtu5val {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.716 19.79c1.396-.522 3.197-.865 4.744-.927m-3.397-4.968l.674 5.08m8.673 7.635c.59-1.62 1.24-3.554 3.032-4.547m-17.127 7.345q1.18.382 2.474.908c1.685-2.534 3.246-3.851 5.395-4.251M21.614 5.726c-2.619 3.576-4.344 4.792-11.06 3.818c.956 4.62-.357 8.04-4.098 10.891c2.237 1.413 4.16 3.666 4.478 6.689");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.yuphq5q9k {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m8.786 42.358l-1.15-2.976c-.67-1.732.626-4.955 1.534-6.304a2.96 2.96 0 0 1 1.548-1.188l9.685-3.248a2.993 2.993 0 0 1 3.798 1.89l1.72 5.13");
}
</style><path class="wxkc7kbcl"/><path class="yuphq5q9k"/><path class="ji71rtbgq"/><path class="qra0bdcxn"/><path class="a9ho_pmgq"/><path class="ff9i8fyqr"/><path class="tegtu5val"/><path class="eib332blp"/>`,
		"fallback": "arcticons:bilibili-comics",
	});
}

export default Component;
